import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;
import java.util.Date;

// 3. Client Invoking Remote Methods
public class RMIClient {
    public static void main(String[] args) {
        try {
            Registry registry = LocateRegistry.getRegistry("localhost", 1099);
            RemoteService service = (RemoteService) registry.lookup("RemoteDateTimeService");

            // Remote Method Invocations
            String greeting = service.sayHello("Engineering Student");
            Date serverTime = service.getServerDate();

            System.out.println("[RPC Response] Greeting: " + greeting);
            System.out.println("[RPC Response] Current Server Time: " + serverTime);

        } catch (Exception e) {
            System.err.println("Client RPC Error: " + e.getMessage());
        }
    }
}
