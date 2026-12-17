<?php

namespace Tests\Feature;

use App\Models\ModuleProgress;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminDeleteTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_delete_a_student_and_their_data(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $student = User::factory()->create(['name' => 'Test Student']);
        ModuleProgress::create(['user_id' => $student->id, 'level' => 1, 'activity_done' => true]);

        $this->actingAs($admin)->get('/admin')->assertSee('Delete');
        $this->actingAs($admin)->delete("/admin/users/{$student->id}")->assertRedirect('/admin');

        $this->assertDatabaseMissing('users', ['id' => $student->id]);
        $this->assertDatabaseMissing('module_progress', ['user_id' => $student->id]);
    }

    public function test_admin_accounts_cannot_be_deleted(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $other = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->delete("/admin/users/{$other->id}");
        $this->assertDatabaseHas('users', ['id' => $other->id]);
    }

    public function test_students_cannot_delete_accounts(): void
    {
        $student = User::factory()->create();
        $victim = User::factory()->create();

        $this->actingAs($student)->delete("/admin/users/{$victim->id}")->assertForbidden();
        $this->assertDatabaseHas('users', ['id' => $victim->id]);
    }
}
