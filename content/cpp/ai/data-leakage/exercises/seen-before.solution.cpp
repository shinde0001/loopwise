#include <iostream>
#include <vector>

int main() {
    int n = 0;
    int m = 0;
    std::cin >> n >> m;
    std::vector<int> train(n);
    for (int& card : train) {
        std::cin >> card;
    }
    int seen = 0;
    for (int i = 0; i < m; i++) {
        int card = 0;
        std::cin >> card;
        for (int t : train) {
            if (t == card) {
                seen++;
                break;
            }
        }
    }
    std::cout << seen << " of " << m << " seen before\n";
    std::cout << (seen == 0 ? "clean" : "leak") << "\n";
    return 0;
}
