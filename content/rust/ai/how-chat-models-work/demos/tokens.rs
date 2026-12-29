const PIECES: [&str; 6] = ["un", "believ", "able", "bank", "s", " "];

fn longest_piece(text: &str) -> Option<usize> {
    let mut best: Option<usize> = None;
    for (i, piece) in PIECES.iter().enumerate() {
        if text.starts_with(piece) && best.map_or(true, |b| piece.len() > PIECES[b].len()) {
            best = Some(i);
        }
    }
    best
}

fn main() {
    let mut text = "unbelievable banks";
    while !text.is_empty() {
        match longest_piece(text) {
            Some(id) => {
                println!("[{}] is token {}", PIECES[id], id);
                text = &text[PIECES[id].len()..];
            }
            None => {
                println!("no piece fits");
                return;
            }
        }
    }
}
