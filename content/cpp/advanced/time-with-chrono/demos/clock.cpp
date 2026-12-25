#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

int main() {
    auto start = std::chrono::steady_clock::now();
    long long sum = 0;
    for (int i = 0; i < 1000000; ++i) {
        sum += i;
    }
    auto stop = std::chrono::steady_clock::now();
    auto took = stop - start;
    std::cout << "sum: " << sum << "\n";
    std::cout << "took less than 10 s: " << (took < 10s) << "\n";
    return 0;
}
