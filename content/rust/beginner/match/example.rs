fn main() {
    let letter = 'b';
    let name = match letter {
        'A' => "Lake Queen",
        'B' | 'b' => "Swift",
        'C' => "Old Ferry",
        _ => "unknown ferry",
    };
    println!("Ferry {}: {}", letter, name);
}
