#include <iostream>
#include <mutex>
#include <thread>

int guests = 0;
std::mutex guests_lock;

void board(int people) {
    for (int i = 0; i < people; i++) {
        std::lock_guard<std::mutex> guard(guests_lock);
        guests = guests + 1;
    }
}

int main() {
    std::thread front(board, 3000);
    std::thread back(board, 2000);
    front.join();
    back.join();
    std::cout << "Guests on board: " << guests << "\n";
    return 0;
}
