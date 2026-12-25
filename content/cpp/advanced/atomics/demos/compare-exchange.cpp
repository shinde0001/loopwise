#include <atomic>
#include <iostream>
#include <thread>
#include <vector>

std::atomic<int> seats{1000};
std::atomic<int> sold{0};

bool sell_one() {
    int seen = seats.load();
    while (seen > 0) {
        if (seats.compare_exchange_weak(seen, seen - 1)) {
            return true;
        }
    }
    return false;
}

void gate() {
    for (int i = 0; i < 300; i++) {
        if (sell_one()) {
            sold++;
        }
    }
}

int main() {
    std::vector<std::thread> gates;
    for (int g = 0; g < 10; g++) {
        gates.push_back(std::thread(gate));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Seats: 1000, sold: " << sold << ", left: " << seats << "\n";
    return 0;
}
