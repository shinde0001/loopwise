#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

class Radio {
public:
    explicit Radio(int number) : number_(number) {}
    int number() const { return number_; }

private:
    int number_;
};

class Crew {
public:
    explicit Crew(int radio) : radio_(std::make_unique<Radio>(radio)) {}
    void add(std::string name) { names_.push_back(name); }
    bool empty() const { return names_.empty(); }
    std::string text() const {
        std::string all;
        for (const std::string& n : names_) {
            all += n + " ";
        }
        return all + "(radio " + std::to_string(radio_->number()) + ")";
    }

private:
    std::vector<std::string> names_;
    std::unique_ptr<Radio> radio_;
};

int main() {
    std::vector<Crew> shifts;
    Crew crew(1);
    std::string word;
    while (std::cin >> word) {
        if (word == "end") {
            if (!crew.empty()) {
                shifts.push_back(std::move(crew));
                crew = Crew(static_cast<int>(shifts.size()) + 1);
            }
        } else {
            crew.add(word);
        }
    }
    if (!crew.empty()) {
        shifts.push_back(std::move(crew));
    }

    if (shifts.empty()) {
        std::cout << "No shifts\n";
    }
    for (std::size_t i = 0; i < shifts.size(); i++) {
        std::cout << "Shift " << i + 1 << ": " << shifts[i].text() << "\n";
    }
    return 0;
}
