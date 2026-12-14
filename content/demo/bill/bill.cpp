#include <iostream>

int main() {
    int prices[] = {120, 45, 80};
    int total = 0;

    for (int price : prices) {
        total += price;
    }

    if (total > 200) {
        total -= 20;
    }

    std::cout << "Please pay " << total << "\n";
    return 0;
}
