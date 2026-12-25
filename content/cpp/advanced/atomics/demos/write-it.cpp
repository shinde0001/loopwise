#include <atomic>
#include <iostream>
#include <thread>

std::atomic<int> guests{0};

void door(int people) {
    for (int i = 0; i < people; i++) {
        guests++;
    }
}

int main() {
    std::thread front(door, 4000);
    std::thread back(door, 1000);
    front.join();
    back.join();
    std::cout << "Guests: " << guests << "\n";
    return 0;
}
