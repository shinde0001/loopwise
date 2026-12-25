#include <iostream>
#include <mutex>
#include <thread>

int sold = 0;
std::mutex sold_lock;

void gate() {
    for (int i = 0; i < 100000; i++) {
        sold_lock.lock();
        sold = sold + 1;
        sold_lock.unlock();
    }
}

int main() {
    std::thread a(gate);
    std::thread b(gate);
    a.join();
    b.join();
    std::cout << "Sold: " << sold << "\n";
    return 0;
}
