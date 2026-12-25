#include <iostream>
#include <thread>

int main() {
    int valley = 0;
    int summit = 0;
    std::thread a([&valley] {
        for (int i = 1; i <= 100; i++) {
            valley += 2;
        }
    });
    std::thread b([&summit] {
        for (int i = 1; i <= 100; i++) {
            summit += 3;
        }
    });
    a.join();
    b.join();
    std::cout << "Valley: " << valley << "\n";
    std::cout << "Summit: " << summit << "\n";
    return 0;
}
