#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int seats = 0;
int sold = 0;
int refused = 0;
std::mutex seats_lock;

void gate(int wanted) {
    for (int i = 0; i < wanted; i++) {
        std::lock_guard<std::mutex> guard(seats_lock);
        if (seats > 0) {
            seats = seats - 1;
            sold = sold + 1;
        } else {
            refused = refused + 1;
        }
    }
}

int main() {
    std::cin >> seats;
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
