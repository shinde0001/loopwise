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
    std::vector<int> visits;
    int n = 0;
    while (std::cin >> n && visits.size() < 10) {
        visits.push_back(n);
    }
    std::vector<std::thread> servers;
    for (int v : visits) {
        servers.push_back(std::thread(server, v));
    }
    for (std::thread& t : servers) {
        t.join();
    }
    std::cout << "Views: " << views << "\n";
    return 0;
}
