#include <iostream>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

class Night {
public:
    void add_all(const std::vector<std::string>& texts) {
        std::vector<int> fresh = winds_;
        for (const std::string& text : texts) {
            fresh.push_back(std::stoi(text));
        }
        winds_ = std::move(fresh);
    }
    int count() const { return static_cast<int>(winds_.size()); }

private:
    std::vector<int> winds_;
};

int main() {
    Night night;
    std::string line;
    while (std::getline(std::cin, line)) {
        std::istringstream words(line);
        std::vector<std::string> texts;
        std::string word;
        while (words >> word) {
            texts.push_back(word);
        }
        try {
            night.add_all(texts);
            std::cout << "Added " << texts.size() << "\n";
        } catch (const std::exception& e) {
            std::cout << "Refused\n";
        }
    }
    std::cout << "Values: " << night.count() << "\n";
    return 0;
}
