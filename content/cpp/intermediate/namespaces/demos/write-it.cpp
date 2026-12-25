#include <iostream>

namespace north {
    const int cabins = 6;

    namespace night {
        const int cabins = 2;
    }
}

int main() {
    std::cout << "Day: " << north::cabins << "\n";
    std::cout << "Night: " << north::night::cabins << "\n";
    return 0;
}
