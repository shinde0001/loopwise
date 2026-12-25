#include <iostream>

template <typename T, typename... Rest>
T largest(T first, Rest... rest) {
    T best = first;
    ((best = rest > best ? rest : best), ...);
    return best;
}

int main() {
    int a = 0;
    int b = 0;
    int c = 0;
    int d = 0;
    std::cin >> a >> b >> c >> d;
    std::cout << "largest of four: " << largest(a, b, c, d) << "\n";
    std::cout << "largest of two: " << largest(a, b) << "\n";
    std::cout << "largest of one: " << largest(d) << "\n";
    return 0;
}
