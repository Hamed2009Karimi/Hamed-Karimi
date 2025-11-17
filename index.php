<html lang="en" dir="ltr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gioca-Tech | Simple & Powerful Date Converter</title>
    <meta name="description"
        content="Welcome to Gioca-Tech's Date Converter. An easy-to-use tool to convert dates between different formats and languages, including English and Persian. Download for Windows now.">
    <meta property="og:title" content="Gioca-Tech | Simple & Powerful Date Converter">
    <meta property="og:description"
        content="Easily convert dates between different formats and languages with our user-friendly Windows app.">
    <meta property="og:image" content="HomePage/img/logo.png">
    <link rel="stylesheet" href="HomePage/HomePage.css">
    <meta property="og:url" content="https://yourwebsite.com">
    <meta property="og:type" content="website">
    <script src="https://unpkg.com/scrollreveal" defer></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
</head>

<body>
    <!-- Background -->
    <canvas id="bgCanvas"></canvas>

    <!-- Header -->
    <header class="glass-header" id="glass-header">
        <div class="logo">
            <img src="HomePage/img/logo.png" alt="Gioca Tech Logo" class="logo-img">
            <span class="logo-span">Gioca Tech</span>
        </div>
        <nav class="main-nav">
            <a class="header-btn" id="header-btn-hero" href="#section-hero">Home</a>
            <a class="header-btn" id="header-btn-features" href="#section-features">Features</a>
            <a class="header-btn" id="header-btn-about" href="#section-about">About</a>
            <a class="header-btn" id="header-btn-download" href="#section-download">Download</a>
            <a class="header-btn" id="header-btn-contact" href="#section-footer">Contact</a>
        </nav>
        <div class="user">
            <i class="fa-solid fa-user"></i>
            <span class="user-text">
                <a href="Log in/login.html" class="user-btn">Log in</a>
                /
                <a href="Sign up/Sign up.html" class="user-btn1">Sign up</a>
            </span>
        </div>
        <div class="hamburger-menu">
            <i class="fa-solid fa-bars"></i>
        </div>
    </header>

    <main>
        <!-- Home -->
        <section class="section-hero" id="section-hero">
            <div class="card">
                <h1>Welcome to Date Converter</h1>
                <p>Easily convert dates between different formats and languages.</p>
                <div>
                    <img src="HomePage/img/logo.png" alt="Date Converter Application Icon" class="card-img">
                </div>
                <a href="#section-download" class="card-btn" onclick="goDownload()">Download now</a>
            </div>
        </section>

        <!-- Features -->
        <?php
        include("HomePage/Features.php");
        ?>

        <!-- About -->
        <?php
        include("HomePage/About.php");
        ?>

        <!-- Download -->
        <?php
        include("HomePage/Download.php");
        ?>
    </main>

    <footer id="section-footer" class="section-footer">
        © 2025 Gioca-Tech. All rights reserved.
    </footer>


    <!-- Connect JS -->
    <script src="HomePage/HomePage.js"></script>
</body>

</html>