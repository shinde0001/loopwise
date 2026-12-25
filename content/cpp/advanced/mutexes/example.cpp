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
    std::vector<std::thread> gates;
    for (int g = 0; g < 10; g++) {
        gates.push_back(std::thread(gate, 200));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Sold today: " << sold << "\n";
    return 0;
}
