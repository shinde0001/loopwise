#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int sold = 0;
std::mutex sold_lock;

void gate(int tickets) {
    for (int i = 0; i < tickets; i++) {
        std::lock_guard<std::mutex> guard(sold_lock);
        sold = sold + 1;
    }
}

int main() {
    std::vector<int> tickets;
    int n = 0;
    while (std::cin >> n && tickets.size() < 10) {
        tickets.push_back(n);
    }
    std::vector<std::thread> gates;
    for (int t : tickets) {
        gates.push_back(std::thread(gate, t));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Sold: " << sold << "\n";
    return 0;
}
