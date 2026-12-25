#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

class Night {
public:
    void add(const std::string& text) {
        int wind = std::stoi(text);
        winds_.push_back(wind);
        sum_ += wind;
    }
    int count() const { return static_cast<int>(winds_.size()); }
    int sum() const { return sum_; }

private:
    std::vector<int> winds_;
    int sum_ = 0;
};

int main() {
    Night night;
    for (std::string text : {"35", "storm", "40"}) {
        try {
            night.add(text);
        } catch (const std::exception& e) {
            std::cout << "Skipped: " << text << "\n";
        }
    }
    std::cout << night.count() << " values, sum " << night.sum() << "\n";
    return 0;
}
