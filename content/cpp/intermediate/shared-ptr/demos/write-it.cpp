#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Notice {
public:
    explicit Notice(std::string text) : text_(text) {}
    ~Notice() { std::cout << "Removed: " << text_ << "\n"; }
    std::string text() const { return text_; }

private:
    std::string text_;
};

int main() {
    std::vector<std::shared_ptr<Notice>> valley;
    std::vector<std::shared_ptr<Notice>> peak;
    auto wind = std::make_shared<Notice>("Strong wind after 16:00");
    valley.push_back(wind);
    peak.push_back(wind);
    std::cout << wind->text() << ", owners: " << wind.use_count() << "\n";
    wind.reset();
    valley.clear();
    std::cout << "Valley cleared\n";
    peak.clear();
    std::cout << "Peak cleared\n";
    return 0;
}
