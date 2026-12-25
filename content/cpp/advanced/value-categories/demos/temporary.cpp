#include <iostream>
#include <string>

struct Note {
    std::string text_;
    explicit Note(std::string text) : text_(text) {}
    ~Note() { std::cout << "end of " << text_ << "\n"; }
};

Note make_note(std::string text) {
    return Note(text);
}

int main() {
    std::cout << make_note("A").text_ << "\n";
    std::cout << "next line\n";
    const Note& kept = make_note("B");
    std::cout << "kept: " << kept.text_ << "\n";
    return 0;
}
