#include <atomic>
#include <iostream>
#include <thread>

std::atomic<int> next_number{1};

int main() {
    int a_number = 0;
    int b_number = 0;
    std::thread a([&a_number] { a_number = next_number.fetch_add(1); });
    std::thread b([&b_number] { b_number = next_number.fetch_add(1); });
    a.join();
    b.join();
    std::cout << "Sum of the two numbers: " << a_number + b_number << "\n";
    std::cout << "Next number: " << next_number << "\n";
    return 0;
}
