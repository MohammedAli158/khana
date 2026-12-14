import java.rmi.RemoteException;
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;
import java.rmi.server.UnicastRemoteObject;
import java.util.Date;

// 2. Remote Implementation and Server Host
public class RMIServer extends UnicastRemoteObject implements RemoteService {

    public RMIServer() throws RemoteException {
        super();
    }

    @Override
    public String sayHello(String name) throws RemoteException {
        return "Hello, " + name + "! Welcome to Java RPC/RMI Service.";
    }

    @Override
    public Date getServerDate() throws RemoteException {
        return new Date();
    }

    public static void main(String[] args) {
        try {
            // Start RMI registry on default port 1099
            Registry registry = LocateRegistry.createRegistry(1099);
            registry.rebind("RemoteDateTimeService", new RMIServer());
            System.out.println(">> RMI Service successfully published on port 1099.");
        } catch (Exception e) {
            System.err.println("Server Error: " + e.getMessage());
        }
    }
}
