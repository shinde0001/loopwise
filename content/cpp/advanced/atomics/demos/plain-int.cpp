#include <iostream>
#include <thread>
#include <vector>

int views = 0;

void server(int visits) {
    for (int i = 0; i < visits; i++) {
        views++;
    }
}

int main() {
    std::vector<std::thread> servers;
    for (int s = 0; s < 8; s++) {
        servers.push_back(std::thread(server, 100000));
    }
    for (std::thread& t : servers) {
        t.join();
    }
    std::cout << "Views today: " << views << " of 800000\n";
    return 0;
}
