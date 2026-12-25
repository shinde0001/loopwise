#include <atomic>
#include <iostream>
#include <thread>
#include <vector>

std::atomic<int> views{0};

void server(int visits) {
    for (int i = 0; i < visits; i++) {
        views++;
    }
}

int main() {
    std::vector<std::thread> servers;
    for (int s = 0; s < 8; s++) {
        servers.push_back(std::thread(server, 5000));
    }
    for (std::thread& t : servers) {
        t.join();
    }
    std::cout << "Views today: " << views << "\n";
    return 0;
}
