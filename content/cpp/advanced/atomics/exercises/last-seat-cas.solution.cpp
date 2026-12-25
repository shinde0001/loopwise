#include <atomic>
#include <iostream>
#include <thread>
#include <vector>

std::atomic<int> seats{0};
std::atomic<int> sold{0};
std::atomic<int> refused{0};

bool sell_one() {
    int seen = seats.load();
    while (seen > 0) {
        if (seats.compare_exchange_weak(seen, seen - 1)) {
            return true;
        }
    }
    return false;
}

void gate(int wanted) {
    for (int i = 0; i < wanted; i++) {
        if (sell_one()) {
            sold++;
        } else {
            refused++;
        }
    }
}

int main() {
    int start = 0;
    std::cin >> start;
    seats = start;
    std::vector<int> wanted;
    int n = 0;
    while (std::cin >> n && wanted.size() < 10) {
        wanted.push_back(n);
    }
    std::vector<std::thread> gates;
    for (int w : wanted) {
        gates.push_back(std::thread(gate, w));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::cout << "Sold: " << sold << "\n";
    std::cout << "Refused: " << refused << "\n";
    std::cout << "Seats left: " << seats << "\n";
    return 0;
}
