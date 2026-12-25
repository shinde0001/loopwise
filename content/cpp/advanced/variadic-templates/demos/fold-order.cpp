#include <iostream>

template <typename... Values>
int from_right(Values... values) {
    return (values - ...);
}

template <typename... Values>
int from_left(Values... values) {
    return (... - values);
}

int main() {
    std::cout << from_right(10, 3, 2) << " " << from_left(10, 3, 2) << "\n";
    return 0;
}
