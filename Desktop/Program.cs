using Photino.NET;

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

        var application = new PhotinoApplication();

        var window = new PhotinoWindow();

        window.SetTitle("DevPulse")
            .SetSize(900,600)
            .Center()
            .Load(startUrl);

        application
            .SetName("DevPulse")
            .SetShutdownMode(PhotinoShutdownMode.OnMainWindowClose)
            .SetNotificationsEnabled(true);


        application.Run(window);
    }
}
