#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<std::function<void()>> on_close;
    on_close.push_back([] { std::cout << "Lock the doors\n"; });
    on_close.push_back([] { std::cout << "Switch off the lights\n"; });
    on_close.push_back([] { std::cout << "Send the report\n"; });
    for (const auto& task : on_close) {
        task();
    }
    return 0;
}
