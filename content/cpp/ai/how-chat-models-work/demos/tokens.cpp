#include <iostream>
#include <string>
#include <vector>

const std::vector<std::string> pieces = {"un", "believ", "able", "bank", "s", " "};

int longest_piece(const std::string& rest) {
    int best = -1;
    for (int i = 0; i < static_cast<int>(pieces.size()); i++) {
        bool fits = rest.compare(0, pieces[i].size(), pieces[i]) == 0;
        if (fits && (best < 0 || pieces[i].size() > pieces[best].size())) {
            best = i;
        }
    }
    return best;
}

int main() {
    std::string text = "unbelievable banks";
    while (!text.empty()) {
        int id = longest_piece(text);
        if (id < 0) {
            std::cout << "no piece fits\n";
            return 1;
        }
        std::cout << "[" << pieces[id] << "] is token " << id << "\n";
        text.erase(0, pieces[id].size());
    }
    return 0;
}
