#include <iostream>

void put_in_order(int& first, int& second) {
    if (first > second) {
        int spare = first;
        first = second;
        second = spare;
    }
}

int main() {
    int a = 0;
    int b = 0;
    int c = 0;
    std::cin >> a >> b >> c;
    put_in_order(a, b);
    put_in_order(b, c);
    put_in_order(a, b);
    std::cout << a << " " << b << " " << c << "\n";
    return 0;
}
