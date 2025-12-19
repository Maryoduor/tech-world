<?php include "header.php"; ?>

<section class="contact">
    <h2>Contact Us</h2>

    <form action="" method="POST">
        <input type="text" name="name" placeholder="Your Name" required>
        <input type="email" name="email" placeholder="Your Email" required>
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
    </form>

    <?php
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        echo "<p class='success'>Thanks! Your message has been received.</p>";
    }
    ?>

</section>

<?php include "footer.php"; ?>

