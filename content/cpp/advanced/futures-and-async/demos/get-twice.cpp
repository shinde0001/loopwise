#include <future>
#include <iostream>

int lookup() {
    return 7;
}

int main() {
    std::future<int> answer = std::async(std::launch::async, lookup);
    std::cout << answer.get() << "\n";
    std::cout << answer.get() << "\n";
    return 0;
}
