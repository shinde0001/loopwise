#include <iostream>
#include <thread>

void report(int lift) {
    for (int i = 0; i < 3; i++) {
        std::cout << "Lift " << lift << " is fine, check " << i << "\n";
    }
}

int main() {
    std::thread a(report, 1);
    std::thread b(report, 2);
    a.join();
    b.join();
    return 0;
}
