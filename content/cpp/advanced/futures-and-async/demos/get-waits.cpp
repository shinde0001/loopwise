#include <chrono>
#include <future>
#include <iostream>
#include <thread>

int slow_lookup() {
    std::this_thread::sleep_for(std::chrono::milliseconds(200));
    return 42;
}

int main() {
    auto start = std::chrono::steady_clock::now();
    std::future<int> answer = std::async(std::launch::async, slow_lookup);
    std::cout << "main goes on\n";
    int value = answer.get();
    auto waited = std::chrono::steady_clock::now() - start;
    std::cout << "The answer: " << value << "\n";
    std::cout << "main waited at least 200 ms: " << (waited >= std::chrono::milliseconds(200) ? "yes" : "no") << "\n";
    return 0;
}
