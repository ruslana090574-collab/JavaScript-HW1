describe('About Assignment (about_assignment.js)', function() {
  it('local variables', function() {
    let temp = 1;
    expect(temp).toBe(1);
  });

  it('global variables', function() {
    // Намеренно без let: демонстрация глобальной переменной.
    temp = 1;
    expect(window.temp).toBe(temp);
  });
});
