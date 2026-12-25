#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

int main() {
    std::chrono::seconds timeout = 5min;
    std::chrono::seconds waited = 0s;
    while (waited < timeout) {
        waited += 70s;
    }
    std::cout << "waited " << waited.count() << " s\n";
    auto over = waited - timeout;
    std::cout << "over by " << over.count() << " s\n";
    std::cout << "in minutes: " << std::chrono::duration_cast<std::chrono::minutes>(waited).count() << "\n";
    return 0;
}
