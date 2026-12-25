#include <functional>
#include <iostream>

int half(int x) {
    return x / 2;
}

int main() {
    std::function<int(int)> rule = half;
    std::cout << rule(40) << "\n";
    int extra = 7;
    rule = [extra](int x) { return x + extra; };
    std::cout << rule(40) << "\n";
    return 0;
}
