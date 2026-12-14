import java.rmi.Remote;
import java.rmi.RemoteException;
import java.util.Date;

// 1. Remote Interface Definition
public interface RemoteService extends Remote {
    String sayHello(String name) throws RemoteException;
    Date getServerDate() throws RemoteException;
}
