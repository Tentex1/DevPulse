using System.Drawing;
using Photino.NET;
using Photino.NET.Server;

namespace DevPulse.Desktop;

class Program
{
    [STAThread]
    static void Main(string[] args)
    {
        string startUrl;

#if DEBUG
        // Geliştirirken doğrudan Vite dev sunucusuna bağlanır (Anlık Hot Reload!)
        startUrl = "http://localhost:1420";
#else
        // Release modunda build edilmiş React dosyalarını (wwwroot) sunar
        PhotinoServer.CreateStaticFileServer(args, out string baseUrl).RunAsync();
        startUrl = baseUrl;
#endif

        var window = new PhotinoWindow()
            .SetTitle("DevPulse")
            .SetUseOsDefaultSize(false)
            .SetSize(new Size(1280, 800))
            .Center()
            .RegisterWebMessageReceivedHandler((sender, message) =>
            {
                var win = (PhotinoWindow)sender!;
                // React'tan gelen mesajları burada C# ile yakalıyoruz:
                if (message == "ping")
                {
                    win.SendWebMessage("pong from C#!");
                }
            })
            .Load(startUrl);

        window.WaitForClose();
    }
}