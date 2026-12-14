import java.io.*;
import java.net.Socket;
import java.util.Scanner;

public class ChatClient {
    public static void main(String[] args) throws IOException {
        Socket socket = new Socket("localhost", 8080);
        BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
        PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
        Scanner scanner = new Scanner(System.in);

        // Inbound listener thread
        new Thread(() -> {
            try {
                String serverMsg;
                while ((serverMsg = in.readLine()) != null) {
                    System.out.println("\n>> " + serverMsg);
                    System.out.print("You: ");
                }
            } catch (IOException ignored) {}
        }).start();

        System.out.print("Enter your nickname: ");
        String username = scanner.nextLine();
        System.out.println("Joined chat! Type messages below:");

        while (scanner.hasNextLine()) {
            System.out.print("You: ");
            String text = scanner.nextLine();
            out.println("[" + username + "]: " + text);
        }
    }
}
