#include <array>
#include <iostream>
#include <string>
#include <vector>

int main() {
    const std::array<std::string, 2> names = {"ink", "rack"};
    int n = 0;
    std::cin >> n;
    std::vector<std::array<int, 2>> x(n);
    std::vector<int> y(n);
    for (int i = 0; i < n; i++) {
        std::cin >> x[i][0] >> x[i][1] >> y[i];
    }
    for (int c = 0; c < 2; c++) {
        bool gives_away = true;
        for (int a = 0; a < n; a++) {
            for (int b = a + 1; b < n; b++) {
                if (x[a][c] == x[b][c] && y[a] != y[b]) {
                    gives_away = false;
                }
            }
        }
        std::cout << names[c] << ": " << (gives_away ? "check it" : "fine") << "\n";
    }
    return 0;
}
