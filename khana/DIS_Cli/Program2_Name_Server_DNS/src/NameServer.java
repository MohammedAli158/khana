import java.io.*;
import java.net.*;
import java.util.HashMap;
import java.util.Map;

class NameServer {
    public static void main(String[] args) {
        int port = 5000;
        Map<String, String> dnsTable = new HashMap<>();
        dnsTable.put("google.com", "142.250.190.46");
        dnsTable.put("github.com", "140.82.121.4");
        dnsTable.put("openai.com", "104.18.7.192");
        dnsTable.put("localhost", "127.0.0.1");

        try (ServerSocket serverSocket = new ServerSocket(port)) {
            System.out.println("DNS Name Server started on port " + port + ". Waiting for queries...");

            while (true) {
                try (Socket clientSocket = serverSocket.accept();
                     BufferedReader in = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()));
                     PrintWriter out = new PrintWriter(clientSocket.getOutputStream(), true)) {

                    String query = in.readLine();
                    if (query != null) {
                        System.out.println("Query received for domain: " + query);
                        String resolvedIP = dnsTable.getOrDefault(query.trim().toLowerCase(), "Host Not Found");
                        out.println(resolvedIP);
                    }
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
