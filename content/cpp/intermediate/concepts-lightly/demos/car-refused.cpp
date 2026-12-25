#include <concepts>
#include <iostream>

struct Car {
    int number = 0;
};

template <std::totally_ordered T>
T bigger(T a, T b) {
    if (a < b) {
        return b;
    }
    return a;
}

int main() {
    Car one{1};
    Car two{2};
    std::cout << bigger(one, two).number << "\n";
    return 0;
}
