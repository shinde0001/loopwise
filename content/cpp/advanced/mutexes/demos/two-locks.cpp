#include <iostream>
#include <mutex>
#include <thread>

int valley = 5000;
int summit = 5000;
std::mutex valley_lock;
std::mutex summit_lock;

void move_up(int n) {
    for (int i = 0; i < n; i++) {
        std::scoped_lock both(valley_lock, summit_lock);
        valley = valley - 1;
        summit = summit + 1;
    }
}

void move_down(int n) {
    for (int i = 0; i < n; i++) {
        std::scoped_lock both(summit_lock, valley_lock);
        summit = summit - 1;
        valley = valley + 1;
    }
}

int main() {
    std::thread up(move_up, 3000);
    std::thread down(move_down, 1000);
    up.join();
    down.join();
    std::cout << "Valley: " << valley << ", summit: " << summit << "\n";
    return 0;
}
