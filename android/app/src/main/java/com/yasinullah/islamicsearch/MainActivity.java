package com.yasinullah.islamicsearch;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.os.Message;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

public class MainActivity extends Activity {

    private static final String APP_URL = "https://yasinullah.github.io/yasin-search/";
    private static final String OFFLINE_URL = "file:///android_asset/offline.html";
    private static final String USERSCRIPT_ASSET = "yasin-fatwa-whatsapp-copy.user.js";
    private static final String PREFS_NAME = "yasin_search_prefs";
    private static final int REQ_FILE_CHOOSER = 1001;
    private static final int REQ_AUDIO_PERM = 1002;

    private WebView webView;
    private ProgressBar progressBar;
    private FrameLayout rootLayout;
    private LinearLayout webToolbar;
    private int coldStartRetries = 0;
    private final Handler uiHandler = new Handler(Looper.getMainLooper());
    private TextView webToolbarTitle;
    private boolean webToolbarVisible = false;
    private int webToolbarHeightPx = 0;
    private long lastBackPressAt = 0;
    private static final long BACK_EXIT_WINDOW_MS = 2000;
    private static final String APP_HOST_PREFIX = "https://yasinullah.github.io/yasin-search";
    private ValueCallback<Uri[]> filePathCallback;
    private PermissionRequest pendingPermissionRequest;
    private String userscriptBody = "";
    private final List<Pattern> matchPatterns = new ArrayList<>();
    private final List<Pattern> excludePatterns = new ArrayList<>();

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        try {
            initApp(savedInstanceState);
        } catch (Throwable t) {
            showCrashScreen(t);
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void initApp(Bundle savedInstanceState) {
        loadUserscript();

        rootLayout = new FrameLayout(this);
        rootLayout.setBackgroundColor(Color.parseColor("#F3F6F4"));

        FrameLayout contentFrame = new FrameLayout(this);
        contentFrame.setBackgroundColor(Color.parseColor("#F3F6F4"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F3F6F4"));
        contentFrame.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progressBar.setMax(100);
        progressBar.setVisibility(View.GONE);
        int barHeight = Math.round(3 * getResources().getDisplayMetrics().density);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            progressBar.setProgressTintList(android.content.res.ColorStateList.valueOf(Color.parseColor("#10B981")));
            progressBar.setProgressBackgroundTintList(android.content.res.ColorStateList.valueOf(Color.TRANSPARENT));
        }
        FrameLayout.LayoutParams barParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                barHeight,
                Gravity.TOP
        );
        contentFrame.addView(progressBar, barParams);

        View toolbarView = buildWebToolbar();
        contentFrame.addView(toolbarView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                webToolbarHeightPx,
                Gravity.TOP
        ));

        rootLayout.addView(contentFrame, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        setContentView(rootLayout);

        try {
            Window window = getWindow();
            if (window != null) {
                window.setStatusBarColor(Color.TRANSPARENT);
                window.setNavigationBarColor(Color.TRANSPARENT);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    window.setNavigationBarContrastEnforced(false);
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    WindowManager.LayoutParams lp = window.getAttributes();
                    if (lp != null) {
                        lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                        window.setAttributes(lp);
                    }
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    window.setDecorFitsSystemWindows(false);
                }
            }
        } catch (Throwable ignored) {
        }

        rootLayout.post(this::hideSystemBars);

        applySafeInsets(rootLayout);
        rootLayout.requestApplyInsets();

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setSupportMultipleWindows(true);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        String defaultUa = s.getUserAgentString();
        if (defaultUa != null && defaultUa.contains("; wv")) {
            s.setUserAgentString(defaultUa.replace("; wv", ""));
        }

        try {
            CookieManager cookieManager = CookieManager.getInstance();
            cookieManager.setAcceptCookie(true);
            cookieManager.setAcceptThirdPartyCookies(webView, true);
        } catch (Throwable ignored) {
        }

        webView.addJavascriptInterface(new YasinBridge(), "YasinBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return handleUri(uri);
            }

            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                super.onPageStarted(view, url, favicon);
                updateWebChrome();
            }

            @Override
            public void onPageCommitVisible(WebView view, String url) {
                super.onPageCommitVisible(view, url);
                injectSafeAreaVars(view);
                maybeInjectUserscript(view, url);
                updateWebChrome();
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                progressBar.setVisibility(View.GONE);
                injectSafeAreaVars(view);
                updateWebChrome();
                if (url != null && url.startsWith(OFFLINE_URL)) {
                    view.evaluateJavascript(
                            "(function(){var b=document.querySelector('button');if(b){b.onclick=function(){location.href='" + APP_URL + "';};}})();",
                            null
                    );
                    return;
                }
                if (url != null && url.startsWith(APP_URL)) {
                    coldStartRetries = 0;
                    if (isNetworkAvailable()) {
                        try {
                            view.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
                        } catch (Throwable ignored) {
                        }
                    }
                }
                maybeInjectUserscript(view, url);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (request.isForMainFrame()) {
                    String failing = request.getUrl() != null ? request.getUrl().toString() : "";
                    if (failing.startsWith(APP_URL)) {
                        int code = error != null ? error.getErrorCode() : -1;
                        if (coldStartRetries < 2 && isRecoverableNetworkError(code)) {
                            coldStartRetries++;
                            try {
                                view.getSettings().setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);
                            } catch (Throwable ignored) {
                            }
                            long delay = coldStartRetries == 1 ? 350L : 900L;
                            uiHandler.postDelayed(() -> {
                                if (webView != null) {
                                    webView.loadUrl(APP_URL);
                                }
                            }, delay);
                            return;
                        }
                        view.loadUrl(OFFLINE_URL);
                    }
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onReceivedTitle(WebView view, String title) {
                super.onReceivedTitle(view, title);
                if (isExternalUrl(view.getUrl())) updateWebToolbarTitle(title);
            }

            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress < 100) {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                } else {
                    progressBar.setVisibility(View.GONE);
                }
            }

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                WebView.HitTestResult result = view.getHitTestResult();
                String extra = result != null ? result.getExtra() : null;
                if (extra != null && (extra.startsWith("http://") || extra.startsWith("https://"))) {
                    view.loadUrl(extra);
                    return false;
                }
                WebView temp = new WebView(MainActivity.this);
                temp.getSettings().setJavaScriptEnabled(true);
                final boolean[] handled = {false};
                temp.setWebViewClient(new WebViewClient() {
                    @Override
                    public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                        if (!handled[0]) {
                            handled[0] = true;
                            Uri u = req.getUrl();
                            if (!handleUri(u)) {
                                webView.loadUrl(u.toString());
                            }
                            v.post(v::destroy);
                        }
                        return true;
                    }
                });
                WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
                transport.setWebView(temp);
                resultMsg.sendToTarget();
                return true;
            }

            @Override
            public void onPermissionRequest(PermissionRequest request) {
                for (String res : request.getResources()) {
                    if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res)) {
                        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                            request.grant(request.getResources());
                        } else {
                            pendingPermissionRequest = request;
                            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_AUDIO_PERM);
                        }
                        return;
                    }
                }
                request.deny();
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    startActivityForResult(params.createIntent(), REQ_FILE_CHOOSER);
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
        });

        webView.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
            try {
                if (url.startsWith("blob:") || url.startsWith("data:")) {
                    return;
                }
                DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
                req.setMimeType(mimetype);
                String cookies = CookieManager.getInstance().getCookie(url);
                if (cookies != null) req.addRequestHeader("cookie", cookies);
                req.addRequestHeader("User-Agent", userAgent);
                String fileName = URLUtil.guessFileName(url, contentDisposition, mimetype);
                req.setTitle(fileName);
                req.allowScanningByMediaScanner();
                req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName);
                DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
                if (dm != null) {
                    dm.enqueue(req);
                    Toast.makeText(this, "Downloading " + fileName, Toast.LENGTH_SHORT).show();
                }
            } catch (Exception e) {
                openExternal(Uri.parse(url));
            }
        });

        applyCacheModeForNetwork();
        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(APP_URL);
        }
    }

    private void hideSystemBars() {
        try {
            Window window = getWindow();
            if (window == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams lp = window.getAttributes();
                if (lp != null && lp.layoutInDisplayCutoutMode != WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES) {
                    lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                    window.setAttributes(lp);
                }
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                window.setDecorFitsSystemWindows(false);
                WindowInsetsController ctrl = window.getInsetsController();
                if (ctrl != null) {
                    ctrl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    ctrl.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                }
            } else {
                View decor = window.getDecorView();
                if (decor != null) {
                    decor.setSystemUiVisibility(
                            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                                    | View.SYSTEM_UI_FLAG_FULLSCREEN
                                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    );
                }
            }
        } catch (Throwable ignored) {
        }
    }

    private void applySafeInsets(View target) {
        target.setOnApplyWindowInsetsListener((v, insets) -> {
            int bottom = 0;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                bottom = insets.getInsets(WindowInsets.Type.ime()).bottom;
            } else {
                int minIme = Math.round(120 * getResources().getDisplayMetrics().density);
                int rawBottom = insets.getSystemWindowInsetBottom();
                if (rawBottom > minIme) {
                    bottom = rawBottom;
                }
            }
            v.setPadding(0, 0, 0, bottom);
            return insets;
        });
    }

    // Native contextual app bar shown only while the WebView displays an
    // external fatwa/ifta page. It sits above the page (the WebView is laid
    // out below it) so it never covers site content, and gives users a clear
    // Material back arrow plus the page title. In-app screens keep the
    // full-bleed layout and use the HTML back arrow instead.
    private View buildWebToolbar() {
        final float density = getResources().getDisplayMetrics().density;
        final int padH = Math.round(6 * density);
        final int statusTop = getStatusBarHeightPx();
        webToolbarHeightPx = statusTop + Math.round(56 * density);

        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setBackgroundColor(Color.WHITE);
        bar.setPadding(padH, statusTop, padH, 0);
        bar.setElevation(6 * density);

        ImageButton back = new ImageButton(this);
        back.setImageResource(R.drawable.ic_back);
        back.setScaleType(android.widget.ImageView.ScaleType.CENTER);
        back.setPadding(0, 0, 0, 0);
        back.setContentDescription("Back");
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            back.setBackground(new android.graphics.drawable.RippleDrawable(
                    android.content.res.ColorStateList.valueOf(Color.parseColor("#1F047857")),
                    null, null));
        }
        back.setOnClickListener(v -> {
            if (webView == null) return;
            if (webView.canGoBack()) {
                webView.goBack();
            } else {
                webView.loadUrl(APP_URL);
            }
        });
        int touchSize = Math.round(44 * density);
        bar.addView(back, new LinearLayout.LayoutParams(touchSize, touchSize));

        webToolbarTitle = new TextView(this);
        webToolbarTitle.setTextColor(Color.parseColor("#0D1B14"));
        webToolbarTitle.setTextSize(android.util.TypedValue.COMPLEX_UNIT_SP, 14f);
        webToolbarTitle.setSingleLine(true);
        webToolbarTitle.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams titleParams = new LinearLayout.LayoutParams(
                0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        titleParams.setMarginStart(Math.round(4 * density));
        titleParams.setMarginEnd(Math.round(8 * density));
        bar.addView(webToolbarTitle, titleParams);

        bar.setVisibility(View.GONE);
        webToolbar = bar;
        return bar;
    }

    private int getStatusBarHeightPx() {
        int resId = getResources().getIdentifier("status_bar_height", "dimen", "android");
        if (resId > 0) {
            return getResources().getDimensionPixelSize(resId);
        }
        return Math.round(24 * getResources().getDisplayMetrics().density);
    }

    private boolean isExternalUrl(String url) {
        return url != null
                && (url.startsWith("http://") || url.startsWith("https://"))
                && !url.startsWith(APP_HOST_PREFIX);
    }

    private void setWebToolbarVisible(boolean show) {
        if (webToolbar == null || webView == null) return;
        if (webToolbarVisible == show) return;
        webToolbarVisible = show;
        webToolbar.setVisibility(show ? View.VISIBLE : View.GONE);
        int top = show ? webToolbarHeightPx : 0;
        ViewGroup.LayoutParams webParams = webView.getLayoutParams();
        if (webParams instanceof FrameLayout.LayoutParams) {
            ((FrameLayout.LayoutParams) webParams).topMargin = top;
            webView.setLayoutParams(webParams);
        }
        if (progressBar != null) {
            ViewGroup.LayoutParams barParams = progressBar.getLayoutParams();
            if (barParams instanceof FrameLayout.LayoutParams) {
                ((FrameLayout.LayoutParams) barParams).topMargin = top;
                progressBar.setLayoutParams(barParams);
            }
        }
    }

    private void updateWebChrome() {
        if (webView == null || webToolbar == null) return;
        boolean externalPage = isExternalUrl(webView.getUrl());
        setWebToolbarVisible(externalPage);
        if (externalPage) updateWebToolbarTitle(null);
    }

    private void updateWebToolbarTitle(String title) {
        if (webToolbarTitle == null) return;
        String text = title != null ? title.trim() : "";
        if (text.isEmpty()) {
            String host = null;
            try {
                String current = webView != null ? webView.getUrl() : null;
                host = current != null ? Uri.parse(current).getHost() : null;
            } catch (Exception ignored) {
            }
            text = host != null && !host.isEmpty() ? host : "Browsing";
        }
        webToolbarTitle.setText(text);
    }

    private void showCrashScreen(Throwable t) {
        try {
            String msg = android.util.Log.getStackTraceString(t);
            android.widget.ScrollView sv = new android.widget.ScrollView(this);
            sv.setBackgroundColor(Color.parseColor("#F3F6F4"));
            android.widget.LinearLayout ll = new android.widget.LinearLayout(this);
            ll.setOrientation(android.widget.LinearLayout.VERTICAL);
            int pad = Math.round(20 * getResources().getDisplayMetrics().density);
            ll.setPadding(pad, pad * 2, pad, pad);
            android.widget.TextView tvTitle = new android.widget.TextView(this);
            tvTitle.setText("Startup Error");
            tvTitle.setTextSize(18f);
            tvTitle.setTextColor(Color.parseColor("#B91C1C"));
            ll.addView(tvTitle);
            android.widget.TextView tvBody = new android.widget.TextView(this);
            tvBody.setText(msg);
            tvBody.setTextSize(11f);
            tvBody.setTextColor(Color.parseColor("#0D1B14"));
            tvBody.setTextIsSelectable(true);
            ll.addView(tvBody);
            android.widget.Button btn = new android.widget.Button(this);
            btn.setText("Copy Error");
            btn.setOnClickListener(v -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) {
                    cm.setPrimaryClip(ClipData.newPlainText("Error", msg));
                    Toast.makeText(this, "Copied", Toast.LENGTH_SHORT).show();
                }
            });
            ll.addView(btn);
            sv.addView(ll);
            setContentView(sv);
        } catch (Throwable ignored) {
        }
    }

    private void injectSafeAreaVars(WebView view) {
        if (view == null) return;
        try {
            String js = "(function(){var r=document.documentElement;if(!r)return;"
                    + "r.style.setProperty('--wta-safe-area-inset-top','0px');"
                    + "r.style.setProperty('--wta-safe-area-inset-bottom','0px');"
                    + "r.style.setProperty('--wta-safe-area-inset-left','0px');"
                    + "r.style.setProperty('--wta-safe-area-inset-right','0px');"
                    + "})();";
            view.evaluateJavascript(js, null);
        } catch (Throwable ignored) {
        }
    }

    private void loadUserscript() {
        StringBuilder sb = new StringBuilder();
        try (InputStream is = getAssets().open(USERSCRIPT_ASSET);
             BufferedReader br = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {
            String line;
            boolean inHeader = false;
            while ((line = br.readLine()) != null) {
                String trim = line.trim();
                if (trim.startsWith("// ==UserScript==")) {
                    inHeader = true;
                } else if (trim.startsWith("// ==/UserScript==")) {
                    inHeader = false;
                } else if (inHeader && trim.startsWith("// @match")) {
                    String pat = trim.substring("// @match".length()).trim();
                    Pattern compiled = compileMatchPattern(pat);
                    if (compiled != null) matchPatterns.add(compiled);
                } else if (inHeader && trim.startsWith("// @exclude")) {
                    String pat = trim.substring("// @exclude".length()).trim();
                    Pattern compiled = compileMatchPattern(pat);
                    if (compiled != null) excludePatterns.add(compiled);
                }
                sb.append(line).append('\n');
            }
        } catch (Exception ignored) {
        }
        userscriptBody = sb.toString();
    }

    private Pattern compileMatchPattern(String match) {
        try {
            StringBuilder regex = new StringBuilder("^");
            for (int i = 0; i < match.length(); i++) {
                char c = match.charAt(i);
                if (c == '*') {
                    regex.append(".*");
                } else if (".+?^${}()|[]\\".indexOf(c) != -1) {
                    regex.append('\\').append(c);
                } else {
                    regex.append(c);
                }
            }
            regex.append('$');
            return Pattern.compile(regex.toString(), Pattern.CASE_INSENSITIVE);
        } catch (Exception e) {
            return null;
        }
    }

    private boolean urlMatchesUserscript(String url) {
        if (url == null || userscriptBody.isEmpty()) return false;
        if (!url.startsWith("http://") && !url.startsWith("https://")) return false;
        for (Pattern ex : excludePatterns) {
            if (ex.matcher(url).matches()) return false;
        }
        for (Pattern mp : matchPatterns) {
            if (mp.matcher(url).matches()) return true;
        }
        return false;
    }

    private void maybeInjectUserscript(WebView view, String url) {
        if (!urlMatchesUserscript(url)) return;
        String shim = "window.GM_setClipboard=function(t){try{window.YasinBridge.copyText(String(t||''));}catch(e){}};"
                + "window.GM_getValue=function(k,d){try{return window.YasinBridge.getPref(String(k),Boolean(d));}catch(e){return d;}};"
                + "window.GM_setValue=function(k,v){try{window.YasinBridge.setPref(String(k),Boolean(v));}catch(e){}};";
        String wrapped = "(function(){try{" + shim + "\n" + userscriptBody + "\n}catch(e){}})();";
        view.evaluateJavascript(wrapped, null);
    }

    private boolean handleUri(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme();
        if (scheme == null) return false;
        if (scheme.equalsIgnoreCase("http") || scheme.equalsIgnoreCase("https") || scheme.equalsIgnoreCase("file")) {
            return false;
        }
        openExternal(uri);
        return true;
    }

    private void openExternal(Uri uri) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
            startActivity(intent);
        } catch (Exception ignored) {
        }
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network network = cm.getActiveNetwork();
            if (network == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(network);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Throwable ignored) {
            return true;
        }
    }

    private void applyCacheModeForNetwork() {
        try {
            if (webView == null) return;
            webView.getSettings().setCacheMode(isNetworkAvailable()
                    ? WebSettings.LOAD_DEFAULT
                    : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        } catch (Throwable ignored) {
        }
    }

    private boolean isRecoverableNetworkError(int code) {
        return code == WebViewClient.ERROR_HOST_LOOKUP
                || code == WebViewClient.ERROR_CONNECT
                || code == WebViewClient.ERROR_IO
                || code == WebViewClient.ERROR_TIMEOUT;
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyCacheModeForNetwork();
        if (rootLayout != null) {
            rootLayout.post(this::hideSystemBars);
        }
    }

    @Override
    protected void onDestroy() {
        uiHandler.removeCallbacksAndMessages(null);
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemBars();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastBackPressAt <= BACK_EXIT_WINDOW_MS) {
            super.onBackPressed();
            return;
        }
        lastBackPressAt = now;
        Toast.makeText(this, "Press back again to exit", Toast.LENGTH_SHORT).show();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                String dataString = data.getDataString();
                if (dataString != null) {
                    results = new Uri[]{Uri.parse(dataString)};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_AUDIO_PERM && pendingPermissionRequest != null) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                pendingPermissionRequest.grant(pendingPermissionRequest.getResources());
            } else {
                pendingPermissionRequest.deny();
            }
            pendingPermissionRequest = null;
        }
    }

    private final class YasinBridge {
        @JavascriptInterface
        public void copyText(String text) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) {
                    cm.setPrimaryClip(ClipData.newPlainText("Fatwa", text));
                }
            });
        }

        @JavascriptInterface
        public boolean getPref(String key, boolean defaultValue) {
            SharedPreferences sp = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
            return sp.getBoolean(key, defaultValue);
        }

        @JavascriptInterface
        public void setPref(String key, boolean value) {
            SharedPreferences sp = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
            sp.edit().putBoolean(key, value).apply();
        }
    }
}
