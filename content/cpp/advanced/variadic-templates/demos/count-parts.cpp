#include <iostream>

template <typename... Parts>
int count_parts(const Parts&...) {
    return sizeof...(Parts);
}

int main() {
    std::cout << count_parts(1, 2.5, "three") << " " << count_parts('x') << " " << count_parts() << "\n";
    return 0;
}
