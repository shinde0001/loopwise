#include <iostream>

int main() {
    for (long long n : {10, 50, 100, 1000}) {
        long long careful = 100 * n;
        long long simple = n * n;
        std::cout << n << ": " << careful << " against " << simple << "\n";
    }
    return 0;
}
