#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int n = 0;
    while (std::cin >> n) {
        loads.push_back(n);
    }

    // First the average, then a second walk through the vector.
    std::cout << loads.size() << " rides\n";
    return 0;
}
