// --- Upgraded Live Dashboard Design Module ---

const buildRenderLayout = function () {

return `
<!DOCTYPE html>
<html>
<head>
    <title>Live Server Monitor Dashboard</title>
    <meta charset="utf-8" />
</head>

<body style="margin:0; background: #070a12; color:#9bffdb; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">

<h2 style="text-align:center; padding:12px; letter-spacing:0.5px;">
LIVE SERVER CONSOLE
</h2>
<h3 style="text-align:center; margin-top:-10px;">
<span style="color:#ffffff;">Full Name:</span> John Lester Untalan •
<span style="color:#00ffd5;">ID:</span> 24-0089 •
<span style="color:#00ffd5;">Section:</span> IT203
</h3>

<canvas id="dashCanvas" width="760" height="320"
style="display:block; margin:18px auto; background: radial-gradient(circle at 50% 40%, #0f1b2d 0%, #05070c 70%); border:2px solid #2ee6a6; box-shadow:0 0 30px rgba(46,230,166,0.35);">
</canvas>

<script>
    const canvas = document.getElementById('dashCanvas');
    const ctx = canvas.getContext('2d');



    // Unique grid + telemetry motif (overhauled coordinates + palette)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = 0.95;
    ctx.lineWidth = 2;

    
    // Corner frame
    ctx.strokeStyle = '#ff2bd6';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 22, canvas.width - 52, canvas.height - 44);

    ctx.globalAlpha = 1;

    // Central beacon
    ctx.fillStyle = '#00ff66';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#00ff66';
    ctx.beginPath();
    ctx.arc(350, 175, 40, 0, Math.PI * 2);
    ctx.fill();

    
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(80, 175);
    ctx.lineTo(620, 175);
    ctx.strokeStyle = '#00ccff';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

   
    ctx.fillText('STATUS OK', 350, 275);

</script>

</body>
</html>
`;
};

module.exports = buildRenderLayout;