
const Index = () => {
  return (
    <div className="min-h-screen">
      <div dangerouslySetInnerHTML={{
        __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscription Service</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Courier New', monospace;
            background: linear-gradient(45deg, #0a0a0a, #1a1a2e, #16213e);
            color: #00ffff;
            overflow-x: hidden;
        }

        /* Scanlines Animation */
        @keyframes scanlines {
            0% { transform: translateY(-100vh); }
            100% { transform: translateY(100vh); }
        }

        .scanlines {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 255, 255, 0.03) 2px,
                rgba(0, 255, 255, 0.03) 4px
            );
            animation: scanlines 3s linear infinite;
            pointer-events: none;
            z-index: 1;
        }

        /* Glow keyframes */
        @keyframes glow {
            0%, 100% { text-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff; }
            50% { text-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff; }
        }

        @keyframes cardGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1); }
            50% { box-shadow: 0 0 40px rgba(0, 255, 255, 0.6), inset 0 0 30px rgba(0, 255, 255, 0.2); }
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }

        @keyframes slideIn {
            from { opacity: 0; transform: translateY(50px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-50px); }
        }

        /* Main container */
        .main-container {
            min-height: 100vh;
            background-image: url('/lovable-uploads/f91d7d4d-06f1-4230-af36-06d0a7db2f71.png');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        .main-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            z-index: 1;
        }

        .content {
            position: relative;
            z-index: 2;
            text-align: center;
            padding: 2rem;
            animation: slideIn 1s ease-out;
        }

        .title {
            font-size: 4rem;
            font-weight: bold;
            color: #ffffff;
            animation: glow 2s ease-in-out infinite alternate;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 3px;
        }

        .subtitle {
            font-size: 1.5rem;
            color: #00ffff;
            margin-bottom: 3rem;
            animation: pulse 3s ease-in-out infinite;
        }

        .subscription-card {
            background: rgba(0, 20, 40, 0.9);
            border: 2px solid #00ffff;
            border-radius: 15px;
            padding: 3rem;
            max-width: 400px;
            margin: 0 auto;
            animation: cardGlow 3s ease-in-out infinite;
            backdrop-filter: blur(10px);
        }

        .plan-title {
            font-size: 2.5rem;
            color: #ffffff;
            margin-bottom: 1rem;
            text-shadow: 0 0 10px #00ffff;
        }

        .plan-price {
            font-size: 3rem;
            color: #00ff00;
            margin-bottom: 2rem;
            text-shadow: 0 0 15px #00ff00;
        }

        .cta-button {
            background: linear-gradient(45deg, #00ffff, #0080ff);
            border: none;
            color: #000;
            padding: 1rem 2rem;
            font-size: 1.2rem;
            font-weight: bold;
            border-radius: 10px;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 2px;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
        }

        .cta-button:hover {
            transform: scale(1.05);
            box-shadow: 0 0 30px rgba(0, 255, 255, 0.8);
            background: linear-gradient(45deg, #00ff00, #00ffff);
        }

        .footer {
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.8);
            padding: 1rem;
            text-align: center;
            border-top: 1px solid #00ffff;
            z-index: 3;
        }

        .footer-link {
            color: #00ffff;
            text-decoration: none;
            margin: 0 2rem;
            transition: all 0.3s ease;
        }

        .footer-link:hover {
            color: #00ff00;
            text-shadow: 0 0 10px #00ff00;
        }

        /* Dialog styles */
        .dialog-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        }

        .dialog {
            background: rgba(0, 20, 40, 0.95);
            border: 2px solid #00ffff;
            border-radius: 15px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 0 50px rgba(0, 255, 255, 0.5);
            backdrop-filter: blur(15px);
            animation: slideIn 0.5s ease-out;
        }

        .dialog h2 {
            color: #ffffff;
            margin-bottom: 1rem;
            text-shadow: 0 0 10px #00ffff;
        }

        .form-group {
            margin-bottom: 1rem;
            text-align: left;
        }

        .form-group label {
            display: block;
            color: #00ffff;
            margin-bottom: 0.5rem;
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid #00ffff;
            border-radius: 5px;
            color: #ffffff;
            font-family: 'Courier New', monospace;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #00ff00;
            box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
        }

        .dialog-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 1.5rem;
        }

        .dialog-button {
            background: linear-gradient(45deg, #00ffff, #0080ff);
            border: none;
            color: #000;
            padding: 0.75rem 1.5rem;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .dialog-button:hover {
            background: linear-gradient(45deg, #00ff00, #00ffff);
            box-shadow: 0 0 15px rgba(0, 255, 255, 0.7);
        }

        .dialog-button.close {
            background: linear-gradient(45deg, #ff0040, #ff4080);
        }

        .dialog-button.close:hover {
            background: linear-gradient(45deg, #ff4080, #ff8040);
        }

        @media (max-width: 768px) {
            .title {
                font-size: 2.5rem;
            }
            
            .subscription-card {
                padding: 2rem;
                margin: 1rem;
            }
            
            .plan-title {
                font-size: 2rem;
            }
            
            .plan-price {
                font-size: 2.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="scanlines"></div>
    
    <div class="main-container">
        <div class="content">
            <h1 class="title">Subscription Service</h1>
            <p class="subtitle">Manage your subscriptions with our platform</p>
            
            <div class="subscription-card">
                <h2 class="plan-title">PRO PLAN</h2>
                <div class="plan-price">$499<span style="font-size: 1rem; color: #00ffff;">/month</span></div>
                <button class="cta-button" onclick="showPlans()">Show Plans</button>
            </div>
        </div>
    </div>

    <footer class="footer">
        <a href="#" class="footer-link" onclick="goHome()">Home</a>
        <a href="#" class="footer-link" onclick="openEmailDialog()">Email</a>
    </footer>

    <!-- Email Dialog -->
    <div id="emailDialog" class="dialog-overlay">
        <div class="dialog">
            <h2>Contact Us</h2>
            <form id="emailForm">
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="subject">Subject:</label>
                    <input type="text" id="subject" name="subject" required>
                </div>
                <div class="form-group">
                    <label for="message">Message:</label>
                    <textarea id="message" name="message" rows="4" required></textarea>
                </div>
                <div class="dialog-buttons">
                    <button type="submit" class="dialog-button">Send</button>
                    <button type="button" class="dialog-button close" onclick="closeEmailDialog()">Close</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        function openEmailDialog() {
            document.getElementById('emailDialog').style.display = 'flex';
        }

        function closeEmailDialog() {
            const dialog = document.getElementById('emailDialog');
            dialog.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                dialog.style.display = 'none';
                dialog.style.animation = 'slideIn 0.3s ease-out';
            }, 300);
        }

        function showPlans() {
            alert('Redirecting to plans page... (This would navigate to your plans page)');
        }

        function goHome() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        document.getElementById('emailForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent! (This would integrate with your email service)');
            closeEmailDialog();
            this.reset();
        });

        // Close dialog when clicking outside
        document.getElementById('emailDialog').addEventListener('click', function(e) {
            if (e.target === this) {
                closeEmailDialog();
            }
        });
    </script>
</body>
</html>
        `
      }} />
    </div>
  );
};

export default Index;
