import java.io.*;
import java.net.Socket;
import java.util.Scanner;

class NameClient {
    public static void main(String[] args) {
        String host = "localhost";
        int port = 5000;

        try (Socket socket = new Socket(host, port);
             PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
             BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             Scanner scanner = new Scanner(System.in)) {

            System.out.print("Enter domain name to resolve (e.g., google.com): ");
            String domain = scanner.nextLine();

            out.println(domain);
            String response = in.readLine();
            System.out.println("Resolved IP Address: " + response);

        } catch (IOException e) {
            System.err.println("Client Connection Error: " + e.getMessage());
        }
    }
}
