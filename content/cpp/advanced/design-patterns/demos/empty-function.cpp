#include <functional>
#include <iostream>

int main() {
    std::function<int(int)> rule;
    std::cout << rule(40) << "\n";
    return 0;
}
