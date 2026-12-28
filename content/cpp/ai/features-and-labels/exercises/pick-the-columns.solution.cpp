#include <iostream>
#include <string>

// The user types n, and then n columns, each as "name when".
// "when" is morning (known before the day starts), evening (known only after the day)
// or label (the column that we want to predict).
// Print "use: name" for morning, "leave out: name" for evening and "label: name" for label.
int main() {
    int n = 0;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        std::string name;
        std::string when;
        std::cin >> name >> when;
        if (when == "morning") {
            std::cout << "use: " << name << "\n";
        } else if (when == "evening") {
            std::cout << "leave out: " << name << "\n";
        } else {
            std::cout << "label: " << name << "\n";
        }
    }
    return 0;
}
