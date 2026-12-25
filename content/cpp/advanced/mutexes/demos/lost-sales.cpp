#include <iostream>
#include <thread>
#include <vector>

int sold = 0;

void gate(int tickets) {
    for (int i = 0; i < tickets; i++) {
        sold = sold + 1;
    }
}

int main() {
    std::vector<std::thread> gates;
    for (int g = 0; g < 10; g++) {
        gates.push_back(std::thread(gate, 100000));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Sold today: " << sold << "\n";
    std::cout << "Tickets in the box: 1000000\n";
    return 0;
}
