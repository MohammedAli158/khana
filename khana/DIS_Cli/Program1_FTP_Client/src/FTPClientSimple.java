import java.io.*;
import java.net.Socket;

public class FTPClientSimple {
    public static void main(String[] args) {
        String server = "127.0.0.1"; // Target FTP Server IP or hostname
        int port = 21;

        try (Socket socket = new Socket(server, port);
             BufferedReader reader = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             PrintWriter writer = new PrintWriter(socket.getOutputStream(), true)) {

            System.out.println("[Connected] Server Response: " + reader.readLine());

            // 1. Send USER authentication
            System.out.println(">> USER anonymous");
            writer.println("USER anonymous");
            System.out.println("[Server] " + reader.readLine());

            // 2. Send PASS authentication
            System.out.println(">> PASS guest@example.com");
            writer.println("PASS guest@example.com");
            System.out.println("[Server] " + reader.readLine());

            // 3. Request Current Directory (PWD)
            System.out.println(">> PWD");
            writer.println("PWD");
            System.out.println("[Server] " + reader.readLine());

            // 4. Terminate Connection
            System.out.println(">> QUIT");
            writer.println("QUIT");
            System.out.println("[Server] " + reader.readLine());

        } catch (IOException e) {
            System.err.println("FTP Client Error: " + e.getMessage());
        }
    }
}
